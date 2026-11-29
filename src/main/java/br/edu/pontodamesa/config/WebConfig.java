package br.edu.pontodamesa.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig implements WebMvcConfigurer {
    private final String origin;

    public WebConfig(@Value("${app.cors.allowed-origin:}") String origin) {
        this.origin = origin;
    }

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        if (!origin.isBlank()) {
            registry.addMapping("/api/**").allowedOrigins(origin)
                .allowedMethods("GET", "POST", "OPTIONS")
                .allowedHeaders("Content-Type").maxAge(3600);
        }
    }
}
