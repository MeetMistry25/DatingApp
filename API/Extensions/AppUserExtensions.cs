using System;
using API.DTOs;
using API.Entites;
using API.Interfaces;

namespace API.Extensions;

public static class AppUserExtensions
{
    public static UserDto toDto(this AppUser user, ITokenService tokenService)
    {
        var token = tokenService.CreateToken(user);
        {
            return new UserDto
            {
                Id = user.Id,
                DisplayName = user.DisplayName,
                Email = user.Email,
                Token = tokenService.CreateToken(user),
                
            };
        }
    }
}
