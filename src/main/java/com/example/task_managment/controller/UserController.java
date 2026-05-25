package com.example.task_managment.controller;


import com.example.task_managment.entity.UserEntity;
import com.example.task_managment.service.UserService;
import lombok.AllArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Controller
@RestController
@AllArgsConstructor
public class UserController {

    private final UserService userService;

    @GetMapping("/user")
    @PreAuthorize("hasAnyRole('USER', 'ADMIN')")
    public List<UserEntity> getAllUsers(){return userService.getAllUsers();}

    @PostMapping("/admin")
    @PreAuthorize("hasRole('ADMIN')")
    public UserEntity addUser(UserEntity user){return userService.addUser(user);}

    @DeleteMapping("/admin")
    @PreAuthorize("hasRole('ADMIN')")
    public void deleteUser(UserEntity user){userService.deleteUser(user);}

    @PutMapping("/user")
    @PreAuthorize("hasAnyRole('USER', 'ADMIN')")
    public UserEntity editUser(UserEntity user){return userService.editUserDetails(user);}
}
