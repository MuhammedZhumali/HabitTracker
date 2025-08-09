package dto;
import lombok.*;
import java.time.Instant;
import java.util.UUID;

@Data @AllArgsConstructor @Builder
public class HabitResponse {
    private UUID id;
    private String title;
    private String description;
    private String schedule;
    private Instant createdAt;
    private boolean archived;
}

