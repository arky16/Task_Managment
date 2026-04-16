package com.example.task_managment.service;


import com.example.task_managment.entity.UserEntity;
import com.example.task_managment.repository.UserRepository;

import java.util.List;

import com.example.task_managment.security.Role;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;


@Service
public class UserService implements UserDetailsService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public  UserService(UserRepository userRepository, PasswordEncoder passwordEncoder){
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {

        UserEntity user = userRepository.findByUsername(username)
                        .orElseThrow(() -> new UsernameNotFoundException("Username not found"));

        return new User(
                user.getUsername(),
                user.getPassword(),
                List.of(new SimpleGrantedAuthority("ROLE_" + user.getRole().name()))
        );
    }
    public UserEntity registerUser(UserEntity user){
        user.setPassword(
                passwordEncoder.encode(user.getPassword())
        );

        if (user.getRole() == null){
            user.setRole(Role.USER);
        }

        return userRepository.save(user);
    }

    public List<UserEntity> getAllUsers(){return userRepository.findAll();}

    public UserEntity addUser(UserEntity user){return userRepository.save(user);}

    public void deleteUser(UserEntity user){userRepository.delete(user);}

    public UserEntity editUserDetails(UserEntity user){return userRepository.save(user);}

}
