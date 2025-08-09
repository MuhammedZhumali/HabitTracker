package service;

import dto.Habit;
import repository.HabitRepository;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

@Service
public class HabitService {
    private final HabitRepository repo;

    public HabitService(HabitRepository repo) { this.repo = repo; }

    public Habit create(String title, String description, String schedule) {
        Habit h = Habit.builder()
                .id(UUID.randomUUID())
                .title(title)
                .description(description)
                .schedule(schedule == null || schedule.isBlank() ? "DAILY" : schedule)
                .createdAt(Instant.now())
                .archived(false)
                .build();
        return repo.save(h);
    }

    public List<Habit> list(boolean includeArchived) {
        var all = repo.findAll();
        if (includeArchived) return all;
        return all.stream().filter(h -> !h.isArchived()).toList();
    }
}
