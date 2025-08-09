package repository;

import com.fasterxml.jackson.core.type.TypeReference;
import dto.Habit;
import org.springframework.stereotype.Repository;

import java.util.*;
import java.util.concurrent.CopyOnWriteArrayList;

@Repository
public class FileHabitRepository implements HabitRepository {
    private final FileStore store;
    private final CopyOnWriteArrayList<Habit> cache;
    private static final String FILE = "habits.json";
    private static final TypeReference<List<Habit>> TYPE = new TypeReference<>() {};

    public FileHabitRepository(FileStore store) {
        this.store = store;
        this.cache = new CopyOnWriteArrayList<>(store.readList(FILE, TYPE, ArrayList::new));
    }

    @Override public List<Habit> findAll() { return List.copyOf(cache); }

    @Override public Optional<Habit> findById(UUID id) {
        return cache.stream().filter(h -> h.getId().equals(id)).findFirst();
    }

    @Override public Habit save(Habit habit) {
        findById(habit.getId()).ifPresent(cache::remove);
        cache.add(habit);
        persist();
        return habit;
    }

    @Override public void archive(UUID id) {
        findById(id).ifPresent(h -> { h.setArchived(true); persist(); });
    }

    private void persist() { store.writeList(FILE, cache); }
}
