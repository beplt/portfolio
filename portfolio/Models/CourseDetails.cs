namespace portfolio.Models;

// A course and its projects, passed to one page.
public class CourseDetails
{
    public Course Course { get; set; } = new();
    public List<Project> Projects { get; set; } = new();

    // The same projects, with cover image and course code, for the card layout.
    public List<FeaturedProject> Cards { get; set; } = new();
}