import React from 'react';
import { publicURL } from '../../utils/publicURL';
import './css/About.css';
import { Container, Grid } from '@mui/material';

function About() {
    return (
        <>
            <div className="myabout">
                <Container max-width="xl">
                    <h2
                        style={{
                            color: '#555',
                            fontFamily: 'helvetica_ce_55_romanregular',
                            fontWeight: 'bolder',
                            fontSize: '35px',
                            textTransform: 'uppercase',
                        }}
                    >
                        About
                    </h2>
                    <div style={{ border: '1px solid #e73131', width: '15%', margin: '0 auto' }}></div>
                    <Grid container style={{ paddingTop: '10vh' }}>
                        <Grid item md={6} xs={12}>
                            <img src={publicURL('/assets/3d-boy-peep.png')} height={400} className="i-about" />
                        </Grid>
                        <Grid item md={6} xs={12}>
                            <p style={{ textAlign: 'justify' }}>
                                Richard Sugiarto is a Software Engineer focused on <b>AI agents</b>, <b>Machine Learning</b>, and <b>Python backend development</b>. He works on the backend engine of an <b>enterprise agentic-AI platform for the life-sciences industry</b>, covering the agent runtime, workflow execution, and <b>MCP tool integration</b>, and builds AI agents for drug-development research, biologics analysis, and GMP document change control. He has also strengthened the platform's <b>no-code ML/DL training engine</b> with regression support, statistically rigorous evaluation, and SHAP-based explainability, and previously developed an <b>AI-powered lead qualification system</b> using Llama and Zapier for real-time automation.
                            </p>
                        </Grid>
                    </Grid>
                </Container>
            </div>
        </>
    );
}

export default About;
