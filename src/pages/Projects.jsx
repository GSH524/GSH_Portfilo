import React from 'react'
import { motion } from 'framer-motion'
import { Github, ExternalLink } from 'lucide-react'

const PROJECTS = [
  {
    title: 'E-commerce website for HouseHolds',
    desc: 'Small Project For Ordering House Hold Need throug Online',
    ss: '/myproject.png',
    tech: ['HTML', 'CSS', 'Javascript'],
    live: 'https://e-commerce-website-gsh.vercel.app/',
    code: 'https://github.com/GSH524/E_commerce_Website_GSH.git'
  },
  {
  title: 'Simple Calculator',
  desc: 'Simple Calculator for Addition, Subtraction, Multipilication and Division',
  ss: '/simplecal.png',
  tech: ['HTML', 'CSS', 'Javascript'],
  live: 'https://simple-calculator-git-main-gudipati-sriharis-projects.vercel.app/',
  code: 'https://github.com/GSH524/Simple_Calculator.git'
  },
  {
    title: 'TIC TAC TOE GAME',
    desc: 'A simple and interactive Tic Tac Toe game for fun, strategy, and quick gameplay.',
    ss: '/tictactoe.png',
    tech: ['HTML', 'CSS', 'Javascript'],
    live: 'https://gsh524.github.io/TicTacToe/',
    code: 'https://github.com/GSH524/TicTacToe.git'
  },
  {
  title: 'Rock Paper Scissor Game',
  desc: 'A fun and fast-paced Rock Paper Scissor game based on quick choices and simple rules',
  ss: '/sps.png',
  tech: ['HTML', 'CSS', 'Javascript'],
  live: 'https://gsh524.github.io/RPS_GAME/',
  code: 'https://github.com/GSH524/RPS_GAME.git'
  },
  {
    title: 'Solar System',
    desc: 'A visual model representing the Sun and its orbiting planets within the Solar System.',
    ss: '/solarsystem.png',
    tech: ['HTML', 'CSS Animation'],
    live: 'https://gsh524.github.io/OrbitaRotation_animation/',
    code: 'https://github.com/GSH524/OrbitaRotation_animation.git'
  },
  {
    title: 'SHOP SMART: Grocery Store Web APP',
    desc: 'SHOP SMART: A user-friendly grocery store web app for seamless online shopping and efficient order management.',
    ss: '/shopsmart.png',
    tech: ['React', 'Express.js', 'Node.js','MongoDB','Stripe','Tailwind CSS'],
    live: '#',
    code: 'https://github.com/GSH524/ShopSmart-Your-Digital-Grocery-Store-Experience2'
  },
  {
    title: 'College Management System',
    desc: 'A college management system is a software solution that streamlines and automates academic, administrative, and student-related operations within an educational institution.',
    ss: '/clzsystem.png',
    tech: ['HTML','CSS','Javascript','Bootstrap','Java', 'JSP', 'Servlets','Oracle SQL'],
    live: '#',
    code: 'https://github.com/GSH524/College_Complaint_System'
  }
]

export default function Projects() {
  return (
    <motion.section
      className="container"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      id="projects"
    >
      <div className="card" style={{ background: 'rgba(255,255,255,0.03)', borderRadius: 16, padding: 30 }}>
        <motion.h2
          className="text-4xl font-semibold text-cyan-400 mb-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          🚀 Projects - Including Major and Minor
        </motion.h2>
        <p className="text-gray-400 mb-10">
          A collection of my works.
        </p>

        <div className="projects-grid" style={{ display: 'grid', gap: 24, gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))' }}>
          {PROJECTS.map((p, idx) => (
            <motion.div
              key={idx}
              className="project-card"
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.4, delay: idx * 0.15 }}
              whileHover={{ scale: 1.03 }}
              viewport={{ once: true }}
              style={{
                background: 'linear-gradient(145deg, rgba(20,20,20,0.9), rgba(10,10,10,0.9))',
                border: '1px solid rgba(0,255,255,0.1)',
                borderRadius: 16,
                padding: 16,
                overflow: 'hidden',
                boxShadow: '0 0 20px rgba(0,255,255,0.08)'
              }}
            >
              <motion.div className="ss" whileHover={{ scale: 1.05 }} style={{ borderRadius: 12, overflow: 'hidden' }}>
                <img
                  src={p.ss}
                  alt={p.title}
                  style={{
                    width: '100%',
                    height: '200px',
                    objectFit: 'cover',
                    borderRadius: 12
                  }}
                />
              </motion.div>

              <div style={{ marginTop: 12 }}>
                <h3 style={{ fontSize: 18, color: '#0ea5e9', marginBottom: 6 }}>{p.title}</h3>
                <p style={{ fontSize: 14, color: '#bbb', marginBottom: 8, lineHeight: 1.6 }}>{p.desc}</p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 10 }}>
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      style={{
                        background: 'rgba(0,255,255,0.05)',
                        border: '1px solid rgba(0,255,255,0.1)',
                        padding: '3px 8px',
                        borderRadius: 6,
                        fontSize: 12,
                        color: '#aaf'
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
                  <motion.a
                    href={p.code}
                    target="_blank"
                    rel="noreferrer"
                    className="btn"
                    whileHover={{ scale: 1.08 }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 5,
                      background: 'rgba(255,255,255,0.05)',
                      color: '#0ea5e9',
                      padding: '6px 12px',
                      borderRadius: 8,
                      fontSize: 13,
                      border: '1px solid rgba(0,255,255,0.1)',
                      textDecoration: 'none'
                    }}
                  >
                    <Github size={14} /> Code
                  </motion.a>
                  <motion.a
                    href={p.live}
                    target="_blank"
                    rel="noreferrer"
                    className="btn"
                    whileHover={{ scale: 1.08 }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 5,
                      background: 'linear-gradient(90deg, #06b6d4, #0891b2)',
                      color: '#fff',
                      padding: '6px 12px',
                      borderRadius: 8,
                      fontSize: 13,
                      textDecoration: 'none'
                    }}
                  >
                    <ExternalLink size={14} /> Live
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}
