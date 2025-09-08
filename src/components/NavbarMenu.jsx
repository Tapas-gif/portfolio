import React, { useState } from 'react';
import { IconButton, Menu, MenuItem, Button, Box } from '@mui/material';
import AppsIcon from '@mui/icons-material/Apps';

export default function NavbarMenu() {
  const ITEM_HEIGHT = 48;
  const [anchorEl, setAnchorEl] = useState(null);

  const handleClick = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);

  const items = [
    {
      name: 'Resume Builder',
      image: "https://logo.gklite.in/resume_builder.jpg",
      link: 'https://resume-builder-anurag.vercel.app/'
    },
    {
      name: 'Entertainment',
      image: "https://logo.gklite.in/entertainment.png",
      link: 'https://entertainment-app-anurag-affection.vercel.app/'
    },
    {
      name: 'Anu AI (Building)',
      image: "https://anu.gklite.in/anu.webp",
      link: 'https://anu.gklite.in/'
    },
  ];

  return (
    <Box>
      <IconButton
        sx={{
          color: '#06b6d4',
          backgroundColor: '#020617',
          '&:hover': { color: '#06b6d4', backgroundColor: '#111111' },
        }}
        aria-label="menu"
        aria-controls="app-menu"
        aria-haspopup="true"
        onClick={handleClick}
      >
        <AppsIcon sx={{ fontSize: 36 }} />
      </IconButton>

      <Menu
        id="app-menu"
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleClose}
        MenuListProps={{ 'aria-labelledby': 'app-menu-button' }}
        PaperProps={{
          style: {
            width: '260px',
            maxHeight: ITEM_HEIGHT * 6.5,
            backgroundColor: '#000000',
            padding: '8px',
          },
        }}
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          {items.map((item, index) => (
            <MenuItem key={index} onClick={handleClose} sx={{ padding: 0 }}>
              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: 'none', width: '100%' }}
              >
                <Button
                  variant="text"
                  sx={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1.5,
                    justifyContent: 'flex-start',
                    padding: '6px 12px',
                    color: 'white',
                    textTransform: 'capitalize',
                    '&:hover': { backgroundColor: '#06b6d4', color: '#000000' },
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{ width: 32, height: 32, borderRadius: '50%' }}
                  />
                  {item.name}
                </Button>
              </a>
            </MenuItem>
          ))}
        </Box>
      </Menu>
    </Box>
  );
}
