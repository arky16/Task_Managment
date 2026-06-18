package com.example.task_managment.service;

import com.example.task_managment.entity.Tasks;
import com.example.task_managment.entity.UserEntity;
import com.example.task_managment.repository.TaskRepository;
import com.example.task_managment.repository.UserRepository;
import dto.TaskRequest;
import exception.ResourceNotFoundException;
import exception.UnauthorizedException;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;
import org.apache.coyote.BadRequestException;
import org.springframework.http.ResponseEntity;
import org.springframework.scheduling.config.Task;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;


@Service
public class TaskService {
    private final UserRepository userRepository;
    private final TaskRepository taskRepository;

    public TaskService(UserRepository userRepository, TaskRepository taskRepository) {
        this.userRepository = userRepository;
        this.taskRepository = taskRepository;
    }

    public Tasks getTaskById(Long id) {
        return taskRepository
                .findById(id).orElseThrow(() -> new ResourceNotFoundException
                        ("Task with id" + id + "was not found")
                );
    }

    public List<Tasks> getAllTasksByUser(String username){
        UserEntity user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return taskRepository.findAllByUser(user);
    }

    public Tasks createTask(TaskRequest request, String username) throws BadRequestException {

        if (request.getTitle() == null || request.getTitle().isBlank()){
            throw new BadRequestException("The title of task cannot be empty");
        }

        if (request.getTitle().length() > 100){
            throw new BadRequestException("The task title cannot exceed 100 characters");
        }

        UserEntity user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Tasks task = new Tasks();
        task.setTitle(request.getTitle());
        task.setDescription(request.getDescription());
        task.setPriority(request.getPriority());
        task.setDeadline(request.getDeadline());
        task.setOwner(username);
        task.setStatus(request.getStatus());
        task.setUser(user);

        return taskRepository.save(task);
    }

    public void deleteTask(Long id, String username){

        Tasks task = taskRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "The task with id "+ id + " is not found"));

        if(!task.getOwner().equals(username)){
            throw new UnauthorizedException("You can delete only your own tasks");
        }

        taskRepository.delete(task);
    }

    public Tasks updateTask(Long id, TaskRequest request, String username) throws BadRequestException {

        Tasks task = taskRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "The task with id" + id + " is not found"));

        if(request.getTitle() == null || request.getTitle().isBlank()){
            throw new BadRequestException("Title cannot be empty");
        }

        if(!task.getOwner().equals(username)){
            throw new UnauthorizedException("You can edit only your own tasks");
        }

        return taskRepository.save(task);
    }

    public Tasks updateStatus(Long id, String status, String username) throws BadRequestException {
        Tasks task = taskRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "The task with id " + id + " is not found"));

        if(!task.getOwner().equals(username)){
            throw new UnauthorizedException("You can update only your own tasks");
        }

        List<String> validStatuses = List.of("TODO", "DONE");

        if (!validStatuses.contains(status)){
            throw new BadRequestException("Invalid status '" + status + "'. Must be one of: " + validStatuses);
        }

        task.setStatus(status);
        return taskRepository.save(task);

    }

    public Tasks assignTask(Tasks task){return taskRepository.save(task);}
}
