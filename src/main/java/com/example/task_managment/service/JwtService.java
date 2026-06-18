package com.example.task_managment.service;


import io.jsonwebtoken.Jwts;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;
import io.jsonwebtoken.security.Keys;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import io.jsonwebtoken.Claims;

import javax.crypto.SecretKey;

@Service
public class JwtService {

    private static final String accessKey = "mySecretKeymySecretKeymySecretKey1234";
    private static final String refreshKey = "myRefreshKeymyRefreshKeymyRefreshKey1234";

    private static final long accessExpirationTime = 1000 * 60 * 60;
    private static final long refreshExpirationTime = 1000 * 60 * 60 * 24 * 7;

    private SecretKey getAccessSignKey(){
        return Keys.hmacShaKeyFor(accessKey.getBytes());
    }
    private SecretKey getRefreshSignKey(){
        return Keys.hmacShaKeyFor(refreshKey.getBytes());
    }

    public String generateAccessToken(UserDetails userDetails){

        List<String> roles = userDetails
                .getAuthorities()
                .stream().map(GrantedAuthority::getAuthority)
                .collect(Collectors.toList());

        Map<String, Object> claims = new HashMap<>();

        claims.put("roles", roles);

        return Jwts.builder()
                .claims(claims)
                .subject(userDetails.getUsername())
                .issuedAt(new Date())
                .expiration(new Date(System.currentTimeMillis() + accessExpirationTime))
                .signWith(getAccessSignKey())
                .compact();
    }

    public String generateRefreshToken(UserDetails userDetails){
        return Jwts.builder()
                .subject(userDetails.getUsername())
                .issuedAt(new Date())
                .expiration(new Date(System.currentTimeMillis()+refreshExpirationTime))
                .signWith(getRefreshSignKey())
                .compact();
    }

    public String refreshAccessToken(String refreshToken){
        try{
            String username = Jwts.parser()
                    .verifyWith(getRefreshSignKey())
                    .build()
                    .parseSignedClaims(refreshToken)
                    .getPayload()
                    .getSubject();

            return Jwts.builder()
                    .subject(username)
                    .issuedAt(new Date())
                    .expiration(new Date(System.currentTimeMillis() + accessExpirationTime))
                    .signWith(getAccessSignKey())
                    .compact();
        }catch (Exception e){
            throw new RuntimeException("Invalid or expired refresh token");
        }


    }

    private Claims extractAllClaims(String token){
        return Jwts.parser()
                .verifyWith(getAccessSignKey())
                .build()
                .parseSignedClaims(token)
                .getPayload();
    }

    public String extractUsername(String token){
        return extractAllClaims(token).getSubject();
    }

    public Date extractExpiration(String token){
        return extractAllClaims(token).getExpiration();
    }

    public boolean isTokenExpired(String token){
        return extractExpiration(token).before(new Date());
    }

    public boolean validateToken(String token){
        try {
            return !isTokenExpired(token);
        } catch (Exception e){
            return false;
        }
    }

    public List<String> extractRoles(String token){
        Claims claims = extractAllClaims(token);

        return claims.get("roles", List.class);
    }

}
