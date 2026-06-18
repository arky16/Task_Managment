package dto;


import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;

@Data
@Getter
@Setter
@AllArgsConstructor
public class TaskRequest {
    private String title;
    private String description;
    private String status = "TODO";
    private String priority;
    private LocalDate deadline;

}
