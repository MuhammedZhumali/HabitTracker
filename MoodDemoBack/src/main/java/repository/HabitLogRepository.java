package repository;

import domain.HabitLog;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

public interface HabitLogRepository {
    List<HabitLog> findByHabitBetween(UUID habitId, LocalDate from, LocalDate to);
    HabitLog upsert(HabitLog log);
}