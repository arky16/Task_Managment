package com.example.task_managment.repository;

import com.example.task_managment.entity.UserEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import com.example.task_managment.entity.Tasks;
import org.springframework.stereotype.Repository;

import java.util.List;


@Repository
public interface TaskRepository extends JpaRepository<Tasks, Long> {
    List<Tasks> findAllByUser(UserEntity user);
}
