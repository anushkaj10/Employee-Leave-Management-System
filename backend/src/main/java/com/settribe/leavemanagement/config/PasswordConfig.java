package com.settribe.leavemanagement.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class PasswordConfig {

    @Bean			//java object
    public PasswordEncoder passwordEncoder() {		//convert it into hash

        return new BCryptPasswordEncoder();
    }
}