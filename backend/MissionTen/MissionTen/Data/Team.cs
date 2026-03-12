using System.ComponentModel.DataAnnotations;

namespace MissionTen.Data
{
    public class Team
    {
        [Key]
        public int TeamId { get; set; }
        [Required]
        public string TeamName { get; set; }
    }
}
