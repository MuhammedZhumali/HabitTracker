package dto;

import domain.HabitLogStatus;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.time.LocalDate;

@Data
public class CreateHabitLogRequest {
    @NotNull private LocalDate date;
    @NotNull
    private HabitLogStatus status;
    private String note;
}