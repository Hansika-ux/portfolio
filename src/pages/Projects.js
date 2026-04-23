import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const featuredRepoNames = ['pws-2-2', 'gethub', 'hello-world'];

function Projects() {
  const [repos, setRepos] = useState([]);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    async function loadRepos() {
      try {
        const responses = await Promise.all(
          featuredRepoNames.map((repoName) =>
            fetch(`https://api.github.com/repos/Hansika-ux/${repoName}`).then((response) => {
              if (!response.ok) {
                throw new Error('Failed to fetch repositories');
              }
              return response.json();
            })
          )
        );

        setRepos(responses);
        setStatus('success');
      } catch (error) {
        console.error(error);
        setStatus('error');
      }
    }

    loadRepos();
  }, []);

  return (
    <div className="page-container">
      <motion.section
        className="projects-hero glass-card"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <span className="eyebrow">GitHub Projects</span>
        <h1>Featured Repositories</h1>
        <p>
          These cards load the repositories currently highlighted on the public GitHub profile.
          To change them later, edit the <code>featuredRepoNames</code> array inside
          <code> src/pages/Projects.js</code>.
        </p>
      </motion.section>

      {status === 'loading' && <p className="status-message">Loading repositories...</p>}
      {status === 'error' && (
        <div className="glass-card status-card">
          <p>
            GitHub data could not be loaded right now. The repository names are already configured,
            so the cards will appear automatically once the API responds.
          </p>
        </div>
      )}

      <div className="projects-grid">
        {repos.map((repo, index) => (
          <motion.article
            key={repo.id}
            className="glass-card project-card"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: index * 0.1 }}
            whileHover={{ y: -8 }}
          >
            <div className="project-topline">
              <span className="repo-badge">Featured Repo</span>
              <span className="repo-language">{repo.language || 'Project'}</span>
            </div>

            <h2>{repo.name}</h2>
            <p>
              {repo.description ||
                'This repository is part of the public GitHub profile and is highlighted on the portfolio.'}
            </p>

            <div className="repo-meta">
              <span>⭐ {repo.stargazers_count}</span>
              <span>🍴 {repo.forks_count}</span>
              <span>👀 {repo.watchers_count}</span>
            </div>

            <div className="project-actions">
              <a href={repo.html_url} target="_blank" rel="noreferrer" className="primary-btn small-btn">
                View Repository
              </a>
              {repo.homepage && (
                <a href={repo.homepage} target="_blank" rel="noreferrer" className="secondary-btn small-btn">
                  Live Demo
                </a>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}

export default Projects;
