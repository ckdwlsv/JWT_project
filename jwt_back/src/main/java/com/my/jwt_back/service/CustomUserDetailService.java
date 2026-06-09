package com.my.jwt_back.service;

import com.my.jwt_back.entity.UserEntity;
import com.my.jwt_back.repository.UserRepository;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
public class CustomUserDetailService implements UserDetailsService {
    private final UserRepository userRepository;

    public CustomUserDetailService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        // email로 엔티티 가져오기
        if (! userRepository.existsByEmail(email)) return null;

        UserEntity userData= userRepository.findByEmail(email);
        // 로그인 정보를 이용해서 출입증 만들러 보내기
        return new CustomUserDetails(userData);
    }
}
