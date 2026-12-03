'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import styles from './page.module.css';

export default function Onboarding() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  
  const handleNext = () => setStep(step + 1);
  const handlePrev = () => setStep(step - 1);
  
  const handleComplete = () => {
    // In a real app, submit form to Firebase here
    router.push('/dashboard');
  };

  return (
    <div className={styles.container}>
      <Card className={styles.formCard}>
        <div className={styles.progress}>
          <div className={`${styles.step} ${step >= 1 ? styles.activeStep : ''}`}>1. Account</div>
          <div className={`${styles.step} ${step >= 2 ? styles.activeStep : ''}`}>2. Organization</div>
          <div className={`${styles.step} ${step >= 3 ? styles.activeStep : ''}`}>3. Mission</div>
        </div>

        <div className={styles.stepContent}>
          {step === 1 && (
            <div className={styles.formGroup}>
              <h2>Create an Account</h2>
              <p className={styles.desc}>Let's start by setting up your login credentials.</p>
              
              <label className={styles.label}>Email Address</label>
              <input type="email" placeholder="hello@nonprofit.org" className={styles.input} />
              
              <label className={styles.label}>Password</label>
              <input type="password" placeholder="••••••••" className={styles.input} />
            </div>
          )}

          {step === 2 && (
            <div className={styles.formGroup}>
              <h2>Organization Details</h2>
              <p className={styles.desc}>Tell us about your organization.</p>
              
              <label className={styles.label}>Organization Name</label>
              <input type="text" placeholder="e.g. Code for Good" className={styles.input} />
              
              <label className={styles.label}>EIN / Tax ID</label>
              <input type="text" placeholder="XX-XXXXXXX" className={styles.input} />
              
              <label className={styles.label}>Primary Cause Area</label>
              <select className={styles.select}>
                <option>Education</option>
                <option>Environment</option>
                <option>Healthcare</option>
                <option>Animal Rescue</option>
              </select>
            </div>
          )}

          {step === 3 && (
            <div className={styles.formGroup}>
              <h2>Your Mission</h2>
              <p className={styles.desc}>What is your core mission and how do you achieve it?</p>
              
              <label className={styles.label}>Mission Statement</label>
              <textarea 
                rows="4" 
                placeholder="We empower communities through..." 
                className={styles.textarea}
              ></textarea>
              
              <label className={styles.label}>Location</label>
              <input type="text" placeholder="City, State" className={styles.input} />
            </div>
          )}
        </div>

        <div className={styles.actions}>
          {step > 1 ? (
            <Button variant="outline" onClick={handlePrev}>Back</Button>
          ) : <span></span>}
          
          {step < 3 ? (
            <Button variant="primary" onClick={handleNext}>Continue</Button>
          ) : (
            <Button variant="primary" onClick={handleComplete}>Complete Setup</Button>
          )}
        </div>
      </Card>
    </div>
  );
}
