package com.example.task_managment.controller;


import com.example.task_managment.service.UserService;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping
public class AuthController {
    public UserService userService;
}
