
package com.aetheris.booking.config;

import com.aetheris.booking.service.JwtService;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.List;

@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private final JwtService jwtService;

    public JwtAuthenticationFilter(JwtService jwtService) {
        this.jwtService = jwtService;
    }

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain
    ) throws ServletException, IOException {

        String authHeader = request.getHeader("Authorization");
        System.out.println("REQUEST: " + request.getMethod() + " " + request.getRequestURI());
        System.out.println("Booking JWT Filter - Authorization header present: " + (authHeader != null));

        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            filterChain.doFilter(request, response);
            return;
        }

        String token = authHeader.substring(7);

        try {
            boolean valid = jwtService.isTokenValid(token);
            System.out.println("Booking JWT Filter - Token valid: " + valid);

            if (!valid) {
                throw new IllegalArgumentException("Invalid token");
            }

            Long userId = jwtService.extractUserId(token);
            String role = jwtService.extractRole(token);

            var authentication =
                    new UsernamePasswordAuthenticationToken(
                            userId,
                            null,
                            List.of(new SimpleGrantedAuthority("ROLE_" + role))
                    );

            SecurityContextHolder.getContext()
                    .setAuthentication(authentication);
            System.out.println("Booking JWT Filter - Authentication set: "
                    + SecurityContextHolder.getContext().getAuthentication().isAuthenticated());

            System.out.println("Booking JWT Filter - Authenticated principal: "
                    + SecurityContextHolder.getContext().getAuthentication().getPrincipal());

        } catch (Exception exception) {
            System.out.println("Booking JWT Filter - Error: " + exception.getClass().getSimpleName() + ": " + exception.getMessage());
            SecurityContextHolder.clearContext();

            response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
            response.setContentType("application/json");
            response.getWriter().write(
                    "{\"message\":\"Invalid or expired authentication token\"}"
            );
            return;
        }

        filterChain.doFilter(request, response);
    }
}
