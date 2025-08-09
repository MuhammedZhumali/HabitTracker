package dto;

import domain.HabitLogStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

import java.time.Instant;
import java.time.LocalDate;
import java.util.UUID;

@Data
@Builder
@AllArgsConstructor
public class HabitLogResponse {
    private UUID id;
    private UUID habitId;
    private LocalDate date;
    private HabitLogStatus status;
    private String note;
    private Instant updatedAt;
}
