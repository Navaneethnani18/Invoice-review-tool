package council;

import java.io.*;
import java.nio.file.*;
import java.util.*;
import java.util.concurrent.Semaphore;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@SpringBootApplication
@RestController
public class InvoiceApp {
    private final Semaphore workers = new Semaphore(2);
    public static void main(String[] args) { SpringApplication.run(InvoiceApp.class, args); }

    @PostMapping(value="/api/read", produces=MediaType.TEXT_PLAIN_VALUE)
    ResponseEntity<String> read(@RequestParam("file") MultipartFile file) throws IOException, InterruptedException {
        if (!workers.tryAcquire()) return ResponseEntity.status(429).body("Both readers are busy. Try again shortly.");
        Path dir = null;
        try {
            dir = Files.createTempDirectory("invoice-");
            file.transferTo(dir.resolve("input"));
            Path script = dir.resolve("read.sh");
            try (InputStream in = getClass().getResourceAsStream("/bin/read.sh")) { Files.copy(in, script); }
            Path output = dir.resolve("text");
            Process process = new ProcessBuilder("timeout","-k","2","45","bash",script.toString(),dir.toString())
                .redirectError(ProcessBuilder.Redirect.DISCARD).redirectOutput(output.toFile()).start();
            if (process.waitFor()!=0 || Files.size(output)>150000)
                return ResponseEntity.unprocessableEntity().body("Cannot read this file. Try a clear image or a PDF of up to four pages.");
            return ResponseEntity.ok().cacheControl(CacheControl.noStore()).body(Files.readString(output));
        } finally {
            try {
                if (dir!=null) try (var files=Files.walk(dir)) {
                    for (Path path: files.sorted(Comparator.reverseOrder()).toList()) Files.deleteIfExists(path);
                }
            } finally { workers.release(); }
        }
    }
}
