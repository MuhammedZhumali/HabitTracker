package dto;

import lombok.*;
import java.time.Instant;
import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor

@Builder
public class Habit {
    private UUID id;
    private String title;
    private String description;
    private String schedule;   // e.g. "DAILY" or "MON,THU"
    private Instant createdAt;
    private boolean archived;
}