package com.DigitalBooking.model.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ProductUpdateDTO {

    private Integer id;
    private String name;
    private String description;
    private Integer stock;
    private String image;
}
