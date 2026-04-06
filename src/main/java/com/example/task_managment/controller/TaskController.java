package com.example.task_managment.controller;

import com.example.task_managment.service.TaskService;
import org.springframework.scheduling.config.Task;
import org.springframework.web.bind.annotation.*;


import java.util.List;


@RestController
@RequestMapping
public class TaskController {
    private TaskService taskService;

    @GetMapping("/tasks")
    public List<Task> getAllTasks(){
        return taskService.getAllTasks();
    }

    @PostMapping("/tasks")
    public Task createTask(@RequestBody Task task){
        return taskService.createTask(task);
    }

    @DeleteMapping("/tasks/delete/{id}")
    public void deleteTask(@RequestBody Task task){
        taskService.deleteTask(task);
    }

    @PutMapping("/tasks/edit/{id}")
    public Task editTask(@RequestBody Task task){
        return taskService.updateTask(task);
    }

    @PostMapping("/tasks/assign/{id}")
    public Task assignTask(@RequestBody Task task){
        return taskService.assignTask(task);
    }


}