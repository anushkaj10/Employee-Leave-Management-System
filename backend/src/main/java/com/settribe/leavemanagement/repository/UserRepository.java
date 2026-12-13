package com.settribe.leavemanagement.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.settribe.leavemanagement.entity.User;

@Repository				//identifies a class or interface
public interface UserRepository extends JpaRepository<User, Long> {		//predefined interface

    Optional<User> findByEmail(String email);

    boolean existsByEmail(String email);
}