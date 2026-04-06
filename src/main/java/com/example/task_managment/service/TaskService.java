package com.example.task_managment.service;

import com.example.task_managment.repository.TaskRepository;
import org.springframework.scheduling.config.Task;
import org.springframework.stereotype.Service;


import java.util.List;

@Service
public class TaskService {
    private TaskRepository taskRepository;

    public List<Task> getAllTasks() {
        return taskRepository.findAll();
    }

    public Task createTask(Task task){
        return taskRepository.save(task);
    }

    public void deleteTask(Task task){
        taskRepository.delete(task);
    }

    public Task updateTask(Task task){return taskRepository.save(task);}

    public Task assignTask(Task task){return taskRepository.save(task);}
}
