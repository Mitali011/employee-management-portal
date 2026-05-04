package com.mitali.employeemanagement.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.mitali.employeemanagement.controller.UserNotFoundException;
import com.mitali.employeemanagement.repository.UserRepository;

import com.mitali.employeemanagement.model.User;


@Service
public class UserService {
    
    @Autowired
    private UserRepository userRepository;

    public User saveUser(User newUser) {
        return userRepository.save(newUser);
    }

    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    public User getUserById(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new UserNotFoundException(id));
    }

    public User updateUser(User newUser, Long id) {
        return userRepository.findById(id)
                .map(user -> {
                    user.setUsername(newUser.getUsername());
                    user.setName(newUser.getName());
                    user.setEmail(newUser.getEmail());
                    return userRepository.save(user);
                }).orElseThrow(() ->new UserNotFoundException(id));
    }

    public String deleteUser(Long id) {
        if (!userRepository.existsById(id)) {
            throw new UserNotFoundException(id);
        }
        userRepository.deleteById(id);
        return "User with the id " + id + " has been successfully deleted.";
    }

    public List<User> searchUsers(String name) {
        return userRepository.findByNameContaining(name);
    }

    /*public List<User> filterUsers(String email) {
        return userRepository.findByEmailContaining(email);
    }*/
}
