import React from 'react';
import { Terminal, Cpu, GitBranch, Zap } from 'lucide-react';

interface TerminalHeaderProps {
  title: string;
  status?: string;
}

const TerminalHeader = ({ title, status = "OPERATIONAL" }: TerminalHeaderProps) => {
  return (
    <div className="bg-linear-to-r from-engineering-blue/10 to-engineering-accent/10 border-b border-engineering-gray/50 p-4 rounded-t-xl">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-600 transition-colors cursor-pointer"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-600 transition-colors cursor-pointer"></div>
            <div className="w-3 h-3 rounded-full bg-green-500 hover:bg-green-600 transition-colors cursor-pointer"></div>
          </div>
          
          <div className="flex items-center gap-2">
            <Terminal className="w-5 h-5 text-engineering-blue" />
            <span className="font-mono font-bold text-engineering-dark">
              {title}
            </span>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2">
            <Cpu className="w-4 h-4 text-engineering-blue" />
            <GitBranch className="w-4 h-4 text-engineering-accent" />
            <Zap className="w-4 h-4 text-engineering-warning" />
          </div>
          
          <div className="px-3 py-1 bg-engineering-success/10 border border-engineering-success/30 rounded-full">
            <span className="text-xs font-mono text-engineering-success font-bold">
              {status}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TerminalHeader;