package com.agriconnect.dto;

import com.agriconnect.entity.Role;

public class UserDto {
    private String name;
    private String email;
    private String password;
    private Role role;
    private String farmerDetails;
    private String expertDetails;

    public UserDto() {}

    public UserDto(String name, String email, String password, Role role, String farmerDetails, String expertDetails) {
        this.name = name;
        this.email = email;
        this.password = password;
        this.role = role;
        this.farmerDetails = farmerDetails;
        this.expertDetails = expertDetails;
    }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }

    public Role getRole() { return role; }
    public void setRole(Role role) { this.role = role; }

    public String getFarmerDetails() { return farmerDetails; }
    public void setFarmerDetails(String farmerDetails) { this.farmerDetails = farmerDetails; }

    public String getExpertDetails() { return expertDetails; }
    public void setExpertDetails(String expertDetails) { this.expertDetails = expertDetails; }
}
