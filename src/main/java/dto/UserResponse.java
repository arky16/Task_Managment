package dto;


import com.example.task_managment.security.Role;
import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class UserResponse {
    private String username;
    private String email;
    private Long id;
    private Role role;
}
