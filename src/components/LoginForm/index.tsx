import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import OutlinedInput from '@mui/material/OutlinedInput';
import InputLabel from '@mui/material/InputLabel';
import InputAdornment from '@mui/material/InputAdornment';
import FormControl from '@mui/material/FormControl';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { MdVisibility, MdVisibilityOff } from 'react-icons/md';

import './styles.scss';
import React, { useEffect, useState } from 'react';
import { useMutation, useQuery } from '@tanstack/react-query';
import { loginService } from '@/services/loginService';
import { useAuth } from '@/context/AuthContext';
import { QUERY_KEY } from '@/constants/QueryKey';
import { userService } from '@/services/userService';
import { IUser } from '@/models/IUser';
import { CircularProgress } from '@mui/material';
import BaseButton from '../base/Button';

export default function LoginForm() {
    const { login } = useAuth();
    const [loginErr, setLoginErr] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [usernameError, setUsernameError] = useState('');
    const [userLoading, setUserLoading] = useState(false);
    const [tknLoading, setTknLoading] = useState(false);
    const [userObj, setUserObj] = useState<IUser | null>();
    const { refetch } = useQuery({
        queryKey: QUERY_KEY.USER_DETAILS(username),
        queryFn: () => userService().getUser(username),
        enabled: false
    });
    const loginMsMutation = useMutation({
        mutationFn: async () => loginService().loginAuth(username, password),
        onSuccess: (response) => {
            if (userObj) login(response.result.token, userObj);
            // const tkn = response.result.token;
            // // get user obj
            // if (tkn) {
            //     LocalStorage.saveToken(tkn);
            //     // refetch();
            //     // if (userObj) login(userObj);
            //     // else setLoginErr('Error loading User details');
            // } else {
            //     setLoginErr('Error loading token.');
            // }
        },
        onError: () => {
            setLoginErr('Invalid username or password. Please try again.');
            setTknLoading(false);
        }
    });
    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            if (username) {
                setUserLoading(true);
                try {
                    refetch().then((res) => {
                        if (res.data) {
                            setUserObj(res.data as IUser);
                            setUsernameError('');
                        } else {
                            setUserObj(null);
                            setUsernameError('Not a registered invDB user');
                        }
                        setUserLoading(false);
                    });
                } catch (error) {
                    setUserLoading(false);
                    setLoginErr('Error fetching User data');
                    console.error('Error fectching data:', error);
                }
            } else {
                setUsernameError('');
            }
        }, 1000);
        return () => clearTimeout(delayDebounceFn);
    }, [username, refetch]);
    const handleUsername = (name: string) => {
        setUsername(name);
    };
    // useEffect(() => {
    //     if (!isLoading) {
    //         if (data) {
    //             setUserObj(data as IUser);
    //             setUsernameError('');
    //         } else {
    //             setUserObj(null);
    //             setUsernameError('Not a registered invDB user');
    //         }
    //         setUserLoading(false);
    //     }
    // }, [refetch]);
    const handleClickShowPassword = () => setShowPassword((show) => !show);
    const handleMouseDownPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
        event.preventDefault();
    };

    const onLogin = (e: any) => {
        e.preventDefault();
        setTknLoading(true);
        loginMsMutation.mutate();
    };

    return (
        <Box>
            <form onSubmit={onLogin}>
                <h1 className="ttl fnt-pt ">invDB LOGIN</h1>
                <TextField
                    id="username"
                    label="Username"
                    variant="outlined"
                    fullWidth
                    value={username}
                    onChange={(e) => handleUsername(e.target.value)}
                    error={!!usernameError}
                    helperText={usernameError}
                    InputProps={{
                        endAdornment: userLoading && <CircularProgress size={20} />
                    }}
                />
                <FormControl sx={{ mt: 2, width: '100%' }} variant="outlined">
                    <InputLabel htmlFor="outlined-adornment-password">Password</InputLabel>
                    <OutlinedInput
                        id="password"
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        endAdornment={
                            <InputAdornment position="end">
                                <IconButton
                                    aria-label="toggle password visibility"
                                    onClick={handleClickShowPassword}
                                    onMouseDown={handleMouseDownPassword}
                                    edge="end"
                                >
                                    {showPassword ? <MdVisibilityOff /> : <MdVisibility />}
                                </IconButton>
                            </InputAdornment>
                        }
                        label="Password"
                        disabled={!!usernameError || username === '' || userLoading}
                    />
                </FormControl>
                <div className="err">{loginErr}</div>
                <BaseButton
                    sx={{ mt: 2, width: '100%' }}
                    variant="contained"
                    type="submit"
                    disabled={!!usernameError || username === '' || password === '' || tknLoading}
                >
                    Login {tknLoading && <CircularProgress size={20} />}
                </BaseButton>
            </form>
        </Box>
    );
}
