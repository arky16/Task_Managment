package com.example.task_managment.controller;


import com.example.task_managment.entity.UserEntity;
import com.example.task_managment.service.JwtService;
import com.example.task_managment.service.UserService;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
public class AuthController {
    private final UserService userService;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;

    public AuthController(UserService userService, AuthenticationManager authenticationManager, JwtService jwtService){
        this.userService = userService;
        this.authenticationManager = authenticationManager;
        this.jwtService = jwtService;
    }

    @PostMapping("/register")
    public UserEntity register(@RequestBody UserEntity user){
        return userService.registerUser(user);
    }

    @PostMapping("/login")
    public String login(@RequestBody UserEntity user){
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                    user.getUsername(),
                    user.getPassword()
                ));
        UserDetails userDetails = userService.loadUserByUsername(user.getUsername());

        return jwtService.generateToken(userDetails);
    }
}
