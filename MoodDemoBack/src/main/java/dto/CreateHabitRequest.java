package dto;
import lombok.Data;
import jakarta.validation.constraints.NotBlank;

@Data
public class CreateHabitRequest {
    @NotBlank
    private String title;
    private String description;
    private String schedule; // optional, default DAILY
}
