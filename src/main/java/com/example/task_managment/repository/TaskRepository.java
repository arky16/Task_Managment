package com.example.task_managment.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.task_managment.entity.Tasks;
import org.springframework.stereotype.Repository;


@Repository
public interface TaskRepository extends JpaRepository<Tasks, Long> {
}
