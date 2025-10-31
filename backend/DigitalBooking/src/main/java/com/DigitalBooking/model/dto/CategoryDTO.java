package com.DigitalBooking.model.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import lombok.Data;

import javax.validation.constraints.NotNull;

@Data
@JsonIgnoreProperties(ignoreUnknown = true)
public class CategoryDTO {

    @NotNull(message = "The 'id' field cannot be null.")
    public Integer id;
    @NotNull(message = "The 'title' field cannot be null.")
    public String title;
    @NotNull(message = "The 'description' field cannot be null.")
    public String description;
    @NotNull(message = "The 'imageUrl' field cannot be null.")
    public String imageUrl;
}
