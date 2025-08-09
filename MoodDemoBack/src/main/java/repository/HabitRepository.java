package repository;

import dto.Habit;
import java.util.*;

public interface HabitRepository {
    List<Habit> findAll();
    Optional<Habit> findById(UUID id);
    Habit save(Habit habit);
    void archive(UUID id);
}