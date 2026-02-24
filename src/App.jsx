import React, { useMemo, useState } from "react";
import { zeroTalentItems } from "./data";

import { Button, Stack, Typography } from "@mui/material";
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

export default function App() {
  const fullName = "Ken-zhin Simeon";
  const items = useMemo(() => zeroTalentItems, []);
  const [index, setIndex] = useState(0);

  const current = items[index];
  const goPrev = () => setIndex((i) => (i === 0 ? items.length - 1 : i - 1));
  const goNext = () => setIndex((i) => (i === items.length - 1 ? 0 : i + 1));

  return (
    <div className="page">
      <div className="card">
     
        <header className="header">
          <h1 className="title">10 Things that Require Zero Talent</h1>
          <p className="subtitle">by {fullName}</p>
        </header>

      
        <div className="imageWrap">
          <img className="image" src={current.url} alt={current.alt} />
        </div>

   
        <section className="content">
          <h2 className="skill">{current.thing}</h2>
          <p className="desc">{current.detail}</p>
        </section>

   
        <footer className="footer" style={{ display: 'flex', justifyContent: 'flex-start', marginTop: '20px' }}>
          <Stack 
            direction="row" 
            alignItems="center" 
            sx={{ 
              border: '1px solid #1976d2', // Blue border
              borderRadius: '4px', 
              overflow: 'hidden' 
            }}
          >

            <Button 
              color="primary" 
              onClick={goPrev}
              sx={{ minWidth: 'auto', px: 2, fontWeight: 'bold' }}
            >
              <ArrowBackIosIcon fontSize="small" /> BACK
            </Button>

        
            <Typography 
              variant="body2" 
              sx={{ 
                px: 2, 
                color: '#1976d2', 
                borderLeft: '1px solid #1976d2', 
                borderRight: '1px solid #1976d2',
                lineHeight: '36px',
                fontWeight: 'bold'
              }}
            >
              {index + 1} / {items.length}
            </Typography>

       
            <Button 
              color="primary" 
              onClick={goNext}
              sx={{ minWidth: 'auto', px: 2, fontWeight: 'bold' }}
            >
              NEXT <ArrowForwardIosIcon fontSize="small" />
            </Button>
          </Stack>
        </footer>
      </div>
    </div>
  );
}