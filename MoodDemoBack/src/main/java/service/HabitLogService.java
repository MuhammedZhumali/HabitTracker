package service;

import domain.HabitLog;
import domain.HabitLogStatus;
import org.springframework.stereotype.Service;
import repository.HabitLogRepository;
import repository.HabitRepository;

import java.time.*;
import java.util.*;

@Service
public class HabitLogService {
    private final HabitRepository habits;
    private final HabitLogRepository logs;

    public HabitLogService(HabitRepository habits, HabitLogRepository logs) {
        this.habits = habits; this.logs = logs;
    }

    public HabitLog createOrUpdate(UUID habitId, LocalDate date, HabitLogStatus status, String note) {
        habits.findById(habitId).orElseThrow(() -> new NoSuchElementException("habit not found"));
        HabitLog log = HabitLog.builder()
                .id(UUID.randomUUID())
                .habitId(habitId)
                .date(date)
                .status(status)
                .note(note)
                .updatedAt(Instant.now())
                .build();
        return logs.upsert(log);
    }

    public List<HabitLog> list(UUID habitId, LocalDate from, LocalDate to) {
        return logs.findByHabitBetween(habitId, from, to);
    }
}