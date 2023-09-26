import { useState, useEffect } from 'react';
import { Button, Modal, TextField, Box } from '@mui/material';

import './SignUpModal.css'
import userApiClient from '../../services/userApiClient';
import { Link } from 'react-router-dom';

const SignUpModal = ({ isOpen, onClose, state }) => {
  const [formData, setFormData] = useState({
    email: '',
    username: '',
    password: '',
    confirmPassword: '',
  });

  const [isPasswordHidden, setIsPasswordHidden] = useState(true);
  const [passwordsMatch, setPasswordsMatch] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (!state) {
      setHasError(false);
      setFormData({
        email: '',
        username: '',
        password: '',
        confirmPassword: '',
      });
    }
  }, [state]);

  
  const handleChange = (event) => {
    setHasError(false);
    const { name, value } = event.target;

    setFormData({ ...formData, [name]: value });

    if (name === "password" || name === "confirmPassword") {
      setPasswordsMatch(formData.password === value);
    }
  };

 
  const handleSubmit = async (event) => {
    event.preventDefault();
    
    // Check if all fields are filled
    const isFormFilled = Object.values(formData).every((value) => value.trim() !== '');
    if (!isFormFilled) {
      setHasError(true);
      return;
    }

    userApiClient.register(formData).then(() => {

      // Close the modal after the form is submitted
      onClose()
      // Redirect to forms
      // TODO:
    })

  };
  

  const handlePasswordVisibility = () => {
    setIsPasswordHidden(!isPasswordHidden);
  }

  return (
    <Modal className="SignUp" open={isOpen} onClose={onClose}>
      <Box
        sx={{
        
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          width:"30%",
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          bgcolor: 'background.paper',
          boxShadow: 24,
          p: 4,
          outline: 'none',
          borderRadius: '10px'
         
        }}
      >
        <h2>Sign Up</h2>
        <div style={{ color: 'red', fontWeight: 600 }}>
                {hasError ? <div>Please fill out all the fields.</div> : null}
        </div>
        <form id='signup-form' onSubmit={handleSubmit}>
          <TextField
            name="email"
            type="email"
            label="Email"
            variant="filled"
            margin="normal"
            fullWidth
            value={formData.email}
            onChange={handleChange}
          />
       
            <TextField
              name="username"
              type="username"
              label="Username"
              variant="filled"
              margin="normal"
              fullWidth
              value={formData.username}
              onChange={handleChange}
            />
          
          <TextField
            name="password"
            type={isPasswordHidden ? "password" : "text"}
            label="Password"
            variant="filled"
            margin="normal"
            fullWidth
            value={formData.password}
            onChange={handleChange}
            InputProps={{
              endAdornment: (
                <Button  style={{ outline: 'none' }} onClick={handlePasswordVisibility}>
                  {isPasswordHidden ? "show" : "hide"}
                </Button>
              ),
            }}
            error={formData.password.length < 8 && formData.password.length > 0}
            helperText={formData.password.length < 8 && formData.password.length > 0
                ? "Password must be at least 8 characters long"
                : null
            }
          />
         
          <TextField
            name="confirmPassword"
            type="password"
            label="Confirm Password"
            variant="filled"
            margin="normal"
            fullWidth
            value={formData.confirmPassword}
            onChange={handleChange}
            error={!passwordsMatch && formData.confirmPassword.length > 0}
            helperText={
            !passwordsMatch && formData.confirmPassword.length > 0
            ? "Passwords do not match"
            : null
          }
        />
          <Button className='Signup-Button'  fullWidth type="submit" variant="contained" sx={{ mt: 2 }}  style={{ outline: 'none' }}>
            Sign Up
          </Button>
          <Link id='continue-as-guest' onClick={onClose}>
            Continue as Guest
          </Link>
        </form>
      </Box>
    </Modal>
  );
};

export default SignUpModal;