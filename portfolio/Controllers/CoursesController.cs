using Microsoft.AspNetCore.Mvc;
using portfolio.Data;
using portfolio.Models;

namespace portfolio.Controllers;

// Viewer side: read-only pages for courses.
public class CoursesController : Controller
{
    private readonly CourseRepository _courses;
    private readonly ProjectRepository _projects;
    private readonly ProjectImageRepository _images;

    public CoursesController(CourseRepository courses, ProjectRepository projects, ProjectImageRepository images)
    {
        _courses = courses;
        _projects = projects;
        _images = images;
    }

    // GET /Courses : every course.
    public async Task<IActionResult> Index()
    {
        return View(await _courses.GetAllAsync());
    }

    // GET /Courses/Details/5 : one course and its projects.
    public async Task<IActionResult> Details(long id)
    {
        var course = await _courses.GetByIdAsync(id);
        if (course == null)
        {
            return NotFound();
        }

        var projects = await _projects.GetByCourseAsync(id);
        var cards = new List<FeaturedProject>();
        foreach (var project in projects)
        {
            var images = await _images.GetByProjectAsync(project.ProjectId);
            cards.Add(new FeaturedProject
            {
                Project = project,
                CourseCode = course.Code,
                CoverUrl = images.FirstOrDefault()?.Url
            });
        }

        var details = new CourseDetails
        {
            Course = course,
            Projects = projects,
            Cards = cards
        };
        return View(details);
    }
}