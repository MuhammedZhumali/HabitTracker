package repository;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.stereotype.Component;
import org.springframework.beans.factory.annotation.Value;
import java.io.IOException;
import java.nio.file.*;
import java.util.List;
import java.util.function.Supplier;

@Component
public class FileStore {
    private final Path dataDir;
    private final ObjectMapper om;

    public FileStore(@Value("${app.dataDir}") String dataDir, ObjectMapper om) throws IOException {
        this.dataDir = Paths.get(dataDir);
        this.om = om;
        Files.createDirectories(this.dataDir);
    }


    public synchronized <T> List<T> readList(String fileName, TypeReference<List<T>> type, Supplier<List<T>> fallback) {
        Path p = dataDir.resolve(fileName);
        if (!Files.exists(p)) return fallback.get();
        try { return om.readValue(Files.readAllBytes(p), type); }
        catch (IOException e) { throw new RuntimeException("Failed to read " + p, e); }
    }

    public synchronized <T> void writeList(String fileName, List<T> data) {
        Path p = dataDir.resolve(fileName);
        Path tmp = dataDir.resolve(fileName + ".tmp");
        try {
            byte[] bytes = om.writeValueAsBytes(data);
            Files.write(tmp, bytes, StandardOpenOption.CREATE, StandardOpenOption.TRUNCATE_EXISTING);
            Files.move(tmp, p, StandardCopyOption.REPLACE_EXISTING, StandardCopyOption.ATOMIC_MOVE);
        } catch (IOException e) { throw new RuntimeException("Failed to write " + p, e); }
    }
}
