package com.DigitalBooking.model.dto;

import lombok.Getter;
import lombok.Setter;

import javax.validation.constraints.NotNull;

@Getter
@Setter
public class ProductDTO {

    @NotNull(message = "The 'id' field cannot be null.")
    private String name;

    @NotNull(message = "The 'description' field cannot be null.")
    private String description;

    @NotNull(message = "The 'stock' field cannot be null.")
    private Integer stock;

    @NotNull(message = "The 'price' field cannot be null.")
    private String price;

    @NotNull(message = "The 'image' field cannot be null.")
    private String image;

    @NotNull(message = "The 'categoryId' field cannot be null.")
    private Integer categoryId;

}