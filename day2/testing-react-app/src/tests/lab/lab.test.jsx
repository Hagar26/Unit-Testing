/* eslint-disable no-undef */
/* eslint-disable no-unused-vars */
// describe("Status component", () => {
//   it('should render "🔴 Offline" and the toggle button on initial render', () => {});
  
//   it('should switch to "🟢 Online" when button is clicked once', () => {});
  
//   it('should switch back to "🔴 Offline" when button is clicked twice', () => {});
// });

// describe("HeroesFromAPI component", () => {
//   it('should display "No heroes available" when API returns an empty list', () => {});

//   it("should render a list of heroes after successful API fetch", () => {});

//   it.skip("BONUS: should display an error message when API request fails with status 500", () => {});
// });

import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import axios from 'axios'; // لازم تعملي import لـ axios هنا
import Status from '../../tests/lab/Status'; 
import HeroesFromAPI from '../../tests/lab/Heroes'; 

vi.mock('axios');

describe("Status component", () => {
  it('should render "🔴 Offline" and the toggle button on initial render', () => {
    render(<Status />);
    expect(screen.getByText(/🔴 Offline/i)).toBeInTheDocument();
  });

  it('should switch to "🟢 Online" when button is clicked once', () => {
    render(<Status />);
    fireEvent.click(screen.getByRole('button'));
    expect(screen.getByText(/🟢 Online/i)).toBeInTheDocument();
  });

  it('should switch back to "🔴 Offline" when button is clicked twice', () => {
    render(<Status />);
    const button = screen.getByRole('button');
    fireEvent.click(button); 
    fireEvent.click(button); 
    expect(screen.getByText(/🔴 Offline/i)).toBeInTheDocument();
  });
});

describe("HeroesFromAPI component", () => {
  
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should display "No heroes available" when API returns an empty list', async () => {
    axios.get.mockResolvedValueOnce({ data: [] });

    render(<HeroesFromAPI />);
    const message = await screen.findByText(/No heroes available/i);
    expect(message).toBeInTheDocument();
  });

  it("should render a list of heroes after successful API fetch", async () => {
    const mockHeroes = [
      { id: 1, name: 'Superman', strength: 10 },
      { id: 2, name: 'Batman', strength: 5 }
    ];

    axios.get.mockResolvedValueOnce({ data: mockHeroes });

    render(<HeroesFromAPI />);
    
    expect(await screen.findByText(/Superman/i)).toBeInTheDocument();
    expect(await screen.findByText(/Batman/i)).toBeInTheDocument();
  });

  it("BONUS: should display an error message when API request fails with status 500", async () => {
    axios.get.mockRejectedValueOnce(new Error('Internal Server Error'));

    render(<HeroesFromAPI />);
    const errorMsg = await screen.findByText(/Failed to fetch heroes/i);
    expect(errorMsg).toBeInTheDocument();
  });
});