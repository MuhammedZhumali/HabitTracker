package repository;

import com.fasterxml.jackson.core.type.TypeReference;
import domain.HabitLog;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.*;
import java.util.concurrent.CopyOnWriteArrayList;

@Repository
public class FileHabitLogRepository implements HabitLogRepository {
    private static final String FILE = "habit_logs.json";
    private static final TypeReference<List<HabitLog>> TYPE = new TypeReference<>() {};
    private final FileStore store;
    private final CopyOnWriteArrayList<HabitLog> cache;

    public FileHabitLogRepository(FileStore store) {
        this.store = store;
        this.cache = new CopyOnWriteArrayList<>(store.readList(FILE, TYPE, ArrayList::new));
    }

    @Override
    public List<HabitLog> findByHabitBetween(UUID habitId, LocalDate from, LocalDate to) {
        return cache.stream()
                .filter(l -> l.getHabitId().equals(habitId)
                        && (l.getDate().isEqual(from) || l.getDate().isAfter(from))
                        && (l.getDate().isEqual(to)   || l.getDate().isBefore(to)))
                .sorted(Comparator.comparing(HabitLog::getDate))
                .toList();
    }

    @Override
    public HabitLog upsert(HabitLog log) {
        cache.removeIf(x -> x.getHabitId().equals(log.getHabitId()) && x.getDate().equals(log.getDate()));
        cache.add(log);
        store.writeList(FILE, cache);
        return log;
    }
}