package controller;

import domain.HabitLog;
import dto.CreateHabitLogRequest;
import dto.HabitLogResponse;
import service.HabitLogService;
import jakarta.validation.Valid;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/habits/{habitId}/logs")
public class HabitLogController {
    private final HabitLogService service;
    public HabitLogController(HabitLogService service) { this.service = service; }

    @PostMapping
    public HabitLogResponse create(@PathVariable UUID habitId, @Valid @RequestBody CreateHabitLogRequest req) {
        HabitLog l = service.createOrUpdate(habitId, req.getDate(), req.getStatus(), req.getNote());
        return toDto(l);
    }

    @GetMapping
    public List<HabitLogResponse> list(
            @PathVariable UUID habitId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate from,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate to) {
        return service.list(habitId, from, to).stream().map(this::toDto).collect(Collectors.toList());
    }

    private HabitLogResponse toDto(HabitLog l) {
        return HabitLogResponse.builder()
                .id(l.getId()).habitId(l.getHabitId()).date(l.getDate())
                .status(l.getStatus()).note(l.getNote()).updatedAt(l.getUpdatedAt())
                .build();
    }
}
