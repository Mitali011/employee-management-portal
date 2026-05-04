package com.mitali.employeemanagement.repository;

import com.mitali.employeemanagement.model.User;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<User, Long> {

    List<User> findByNameContaining(String name);

}
