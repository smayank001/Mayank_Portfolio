import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';

const PortfolioHero = () => {
  const [promptText, setPromptText] = useState('');
  const [showResponse, setShowResponse] = useState(false);
  const [responseText, setResponseText] = useState('');

  const fullPrompt = 'User: Who is Mayank Saxena?';
  const fullResponse = 'AI: Mayank Saxena is a Full Stack Developer skilled in React.js, Vue.js, Node.js, and building scalable applications.';

  useEffect(() => {
    // Typewriter effect for prompt
    let promptIndex = 0;
    const promptTimer = setInterval(() => {
      if (promptIndex < fullPrompt.length) {
        setPromptText(fullPrompt.slice(0, promptIndex + 1));
        promptIndex++;
      } else {
        clearInterval(promptTimer);
        // Show response after prompt is complete
        setTimeout(() => {
          setShowResponse(true);
          // Typewriter effect for response
          let responseIndex = 0;
          const responseTimer = setInterval(() => {
            if (responseIndex < fullResponse.length) {
              setResponseText(fullResponse.slice(0, responseIndex + 1));
              responseIndex++;
            } else {
              clearInterval(responseTimer);
            }
          }, 50);
        }, 500);
      }
    }, 80);

    return () => clearInterval(promptTimer);
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-secondary section-padding">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          {/* AI Chat Interface */}
          <div className="ai-prompt-container mb-8">
            <div className="space-y-4">
              {/* User Prompt */}
              <div className="prompt-text">
                <span className="font-medium">{promptText}</span>
                {promptText.length < fullPrompt.length && (
                  <span className="typing-animation">|</span>
                )}
              </div>

              {/* AI Response */}
              {showResponse && (
                <div className="ai-response">
                  <span>{responseText}</span>
                  {responseText.length < fullResponse.length && (
                    <span className="typing-animation">|</span>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Hero Content */}
          <div className="text-center space-y-6">
            <h1 className="text-hero font-bold text-primary leading-tight">
              Mayank Saxena
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Full Stack Developer specializing in React.js, Vue.js, and Node.js
            </p>
            
            {/* Resume Download Button */}
            <div className="pt-8">
              <Button 
                className="btn-professional group"
                size="lg"
                asChild
              >
                <a href="/Mayank_Full_Stack_Developer.pdf" download>
                  <Download className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                  Download Resume
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PortfolioHero;