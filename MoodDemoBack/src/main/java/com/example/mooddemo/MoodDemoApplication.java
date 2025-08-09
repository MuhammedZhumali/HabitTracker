package com.example.mooddemo;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication(scanBasePackages = {
        "com.example.mooddemo",
        "controller",
        "service",
        "repository",
        "config",
        "domain",
        "dto"
})
public class MoodDemoApplication {

    public static void main(String[] args) { SpringApplication.run(MoodDemoApplication.class, args); }
}
