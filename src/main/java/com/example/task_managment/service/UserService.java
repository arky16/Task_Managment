package com.example.task_managment.service;


import com.example.task_managment.entity.UserEntity;
import com.example.task_managment.repository.UserRepository;

import java.util.List;

import com.example.task_managment.security.Role;
import dto.AuthRequest;
import dto.RegisterRequest;
import dto.UserResponse;
import exception.ResourceNotFoundException;
import lombok.AllArgsConstructor;
import org.springframework.security.authentication.BadCredentialsException;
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
    private final JwtService jwtService;

    public  UserService(UserRepository userRepository, PasswordEncoder passwordEncoder, JwtService jwtService){
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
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

    public String login(AuthRequest request){

        UserEntity user = userRepository.findByUsername(request.getUsername())
                .orElseThrow(() -> new ResourceNotFoundException("User '" + request.getUsername() + "' not found"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())){
            throw new BadCredentialsException("Invalid password");
        }

        return jwtService.generateAccessToken(user);
    }

    public UserResponse registerUser(RegisterRequest request){

        if (request.getPassword().length() < 6){
            throw new BadCredentialsException("Password must be at least 6 characters");
        }

        UserEntity user = new UserEntity();
        user.setUsername(request.getUsername());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole(Role.USER);

        UserEntity savedUser = userRepository.save(user);

        return new UserResponse(
                savedUser.getUsername(),
                savedUser.getEmail(),
                savedUser.getId(),
                savedUser.getRole()
                );



    }

    public List<UserEntity> getAllUsers(){return userRepository.findAll();}

    public UserEntity addUser(UserEntity user){return userRepository.save(user);}

    public void deleteUser(UserEntity user){userRepository.delete(user);}

    public UserEntity editUserDetails(UserEntity user){return userRepository.save(user);}

}
