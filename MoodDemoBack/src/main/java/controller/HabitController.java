package controller;

import dto.CreateHabitRequest;
import dto.Habit;
import dto.HabitResponse;
import service.HabitService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/habits")
public class HabitController {
    private final HabitService service;
    public HabitController(HabitService service) { this.service = service; }

    @PostMapping
    public HabitResponse create(@Valid @RequestBody CreateHabitRequest req) {
        Habit h = service.create(req.getTitle(), req.getDescription(), req.getSchedule());
        return toDto(h);
    }

    @GetMapping
    public List<HabitResponse> list(@RequestParam(defaultValue = "false") boolean includeArchived) {
        return service.list(includeArchived).stream().map(this::toDto).toList();
    }

    private HabitResponse toDto(Habit h) {
        return HabitResponse.builder()
                .id(h.getId()).title(h.getTitle()).description(h.getDescription())
                .schedule(h.getSchedule()).createdAt(h.getCreatedAt()).archived(h.isArchived())
                .build();
    }
}
