using Microsoft.AspNetCore.Mvc;
using portfolio.Data;
using portfolio.Models;

namespace portfolio.Controllers;

// Viewer side: read-only pages for projects.
public class ProjectsController : Controller
{
    private readonly ProjectRepository _projects;
    private readonly CourseRepository _courses;
    private readonly ProjectImageRepository _images;

    public ProjectsController(ProjectRepository projects, CourseRepository courses, ProjectImageRepository images)
    {
        _projects = projects;
        _courses = courses;
        _images = images;
    }

    // GET /Projects or /Projects?courseId=1 : every project as a card, optionally for one course.
    public async Task<IActionResult> Index(long? courseId)
    {
        var courses = await _courses.GetAllAsync();
        var codes = courses.ToDictionary(c => c.CourseId, c => c.Code);
        var projects = courseId.HasValue
            ? await _projects.GetByCourseAsync(courseId.Value)
            : await _projects.GetAllAsync();

        var items = new List<FeaturedProject>();
        foreach (var project in projects)
        {
            var images = await _images.GetByProjectAsync(project.ProjectId);
            items.Add(new FeaturedProject
            {
                Project = project,
                CourseCode = codes.GetValueOrDefault(project.CourseId, ""),
                CoverUrl = images.FirstOrDefault()?.Url
            });
        }

        return View(new ProjectsIndexViewModel
        {
            Courses = courses,
            SelectedCourseId = courseId,
            Items = items
        });
    }

    // GET /Projects/Details/5 : one project, its course, images and video.
    public async Task<IActionResult> Details(long id)
    {
        var project = await _projects.GetByIdAsync(id);
        if (project == null)
        {
            return NotFound();
        }

        var details = new ProjectDetails
        {
            Project = project,
            Course = (await _courses.GetByIdAsync(project.CourseId))!,
            Images = await _images.GetByProjectAsync(id)
        };
        return View(details);
    }
}