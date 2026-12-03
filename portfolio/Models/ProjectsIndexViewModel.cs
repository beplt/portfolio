namespace portfolio.Models;

// Everything the Projects page shows: the filter pills and the project cards.
public class ProjectsIndexViewModel
{
    public List<Course> Courses { get; set; } = new();
    public long? SelectedCourseId { get; set; }
    public List<FeaturedProject> Items { get; set; } = new();
}
