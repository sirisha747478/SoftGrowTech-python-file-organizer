import React, { useState } from 'react';
import { 
  Folder, 
  File, 
  Image as ImageIcon, 
  FileText, 
  Video, 
  Music, 
  Archive, 
  ChevronRight, 
  Download, 
  Copy, 
  Check, 
  Play, 
  RefreshCw,
  Info,
  Code,
  Type
} from 'lucide-react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { motion, AnimatePresence } from 'motion/react';

const PYTHON_CODE = `import os
import shutil
import time

def get_unique_path(path):
    """
    If a file with the same name exists, append a number to make it unique.
    Example: report.pdf -> report (1).pdf
    """
    if not os.path.exists(path):
        return path
    
    filename, extension = os.path.splitext(path)
    counter = 1
    while os.path.exists(f"{filename} ({counter}){extension}"):
        counter += 1
    return f"{filename} ({counter}){extension}"

def organize_files(directory):
    # Define folder names for different file types
    categories = {
        'Images': ['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.svg', '.webp'],
        'Documents': ['.pdf', '.docx', '.txt', '.xlsx', '.pptx', '.csv', '.rtf'],
        'Videos': ['.mp4', '.mov', '.avi', '.mkv', '.wmv', '.flv'],
        'Audio': ['.mp3', '.wav', '.flac', '.aac', '.ogg'],
        'Archives': ['.zip', '.rar', '.tar', '.gz', '.7z'],
        'Fonts': ['.ttf', '.otf', '.woff', '.woff2'],
        'Code': ['.py', '.js', '.html', '.css', '.ts', '.tsx', '.json', '.cpp', '.java'],
    }

    # Initialize summary stats
    stats = {cat: 0 for cat in categories.keys()}
    stats['Others'] = 0
    total_processed = 0

    try:
        # Check if directory exists
        if not os.path.isdir(directory):
            print(f"Error: '{directory}' is not a valid directory.")
            return

        print(f"--- Starting organization in: {directory} ---")
        
        # Get all items in directory
        items = os.listdir(directory)
        
        for item in items:
            item_path = os.path.join(directory, item)
            
            # Skip directories, only process files
            if not os.path.isfile(item_path):
                continue
            
            total_processed += 1
            file_ext = os.path.splitext(item).lower()
            target_category = 'Others'
            
            # Identify category
            for category, extensions in categories.items():
                if file_ext in extensions:
                    target_category = category
                    break
            
            # Create category folder if it doesn't exist
            target_folder = os.path.join(directory, target_category)
            if not os.path.exists(target_folder):
                os.makedirs(target_folder)
            
            # Handle duplicate names
            destination_path = os.path.join(target_folder, item)
            final_destination = get_unique_path(destination_path)
            
            # Move the file
            try:
                shutil.move(item_path, final_destination)
                stats[target_category] += 1
                print(f"Moved: {item} -> {target_category}/")
            except PermissionError:
                print(f"Permission Denied: Could not move {item}")
            except Exception as e:
                print(f"Error moving {item}: {e}")

        # Display Summary
        print("\\n--- Organization Summary ---")
        print(f"Total files processed: {total_processed}")
        for cat, count in stats.items():
            if count > 0:
                print(f"- {cat}: {count} files")
        print("----------------------------")

    except PermissionError:
        print("Error: Permission denied to access this folder.")
    except Exception as e:
        print(f"An unexpected error occurred: {e}")

if __name__ == "__main__":
    print("Python File Organizer CLI")
    folder_path = input("Enter the full path of the folder to organize: ").strip()
    
    # Simple path cleanup for common user inputs
    if folder_path.startswith('"') and folder_path.endswith('"'):
        folder_path = folder_path[1:-1]
        
    organize_files(folder_path)`;

const INITIAL_FILES = [
  { name: 'vacation.jpg', type: 'image' },
  { name: 'report.pdf', type: 'document' },
  { name: 'movie.mp4', type: 'video' },
  { name: 'song.mp3', type: 'audio' },
  { name: 'backup.zip', type: 'archive' },
  { name: 'notes.txt', type: 'document' },
  { name: 'presentation.pptx', type: 'document' },
  { name: 'profile.png', type: 'image' },
  { name: 'script.py', type: 'code' },
  { name: 'Roboto.ttf', type: 'font' },
  { name: 'unknown_file.xyz', type: 'other' },
  { name: 'report.pdf', type: 'document', isDuplicate: true },
];

export default function App() {
  const [copied, setCopied] = useState(false);
  const [simulating, setSimulating] = useState(false);
  const [organized, setOrganized] = useState(false);
  const [files, setFiles] = useState(INITIAL_FILES);

  const handleCopy = () => {
    navigator.clipboard.writeText(PYTHON_CODE);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([PYTHON_CODE], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'organizer.py';
    a.click();
    URL.revokeObjectURL(url);
  };

  const runSimulation = () => {
    setSimulating(true);
    setTimeout(() => {
      setOrganized(true);
      setSimulating(false);
    }, 2000);
  };

  const resetSimulation = () => {
    setOrganized(false);
    setFiles(INITIAL_FILES);
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'image': return <ImageIcon className="w-4 h-4 text-blue-500" />;
      case 'document': return <FileText className="w-4 h-4 text-orange-500" />;
      case 'video': return <Video className="w-4 h-4 text-red-500" />;
      case 'audio': return <Music className="w-4 h-4 text-purple-500" />;
      case 'archive': return <Archive className="w-4 h-4 text-amber-500" />;
      case 'code': return <Code className="w-4 h-4 text-emerald-500" />;
      case 'font': return <Type className="w-4 h-4 text-indigo-500" />;
      default: return <File className="w-4 h-4 text-gray-500" />;
    }
  };

  const getCategoryStats = () => {
    const stats: Record<string, number> = {};
    files.forEach(f => {
      let cat = 'Others';
      if (f.type === 'image') cat = 'Images';
      else if (f.type === 'document') cat = 'Documents';
      else if (f.type === 'video') cat = 'Videos';
      else if (f.type === 'audio') cat = 'Audio';
      else if (f.type === 'archive') cat = 'Archives';
      else if (f.type === 'code') cat = 'Code';
      else if (f.type === 'font') cat = 'Fonts';
      
      stats[cat] = (stats[cat] || 0) + 1;
    });
    return stats;
  };

  return (
    <div className="min-h-screen p-6 md:p-12 max-w-6xl mx-auto">
      {/* Header */}
      <header className="mb-12">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-black rounded-lg">
            <Folder className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight">Python File Organizer</h1>
        </div>
        <p className="text-gray-500 max-w-2xl text-lg">
          A robust Python utility to automatically categorize and move files into dedicated folders based on their file extensions, with duplicate handling and error reporting.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column: Code & Info */}
        <div className="space-y-8">
          <section className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-gray-50">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
                <span className="ml-2 text-xs font-mono text-gray-400 uppercase tracking-widest">organizer.py</span>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={handleCopy}
                  className="p-1.5 hover:bg-gray-200 rounded-md transition-colors text-gray-500"
                  title="Copy Code"
                >
                  {copied ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
                </button>
                <button 
                  onClick={handleDownload}
                  className="p-1.5 hover:bg-gray-200 rounded-md transition-colors text-gray-500"
                  title="Download Script"
                >
                  <Download className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="text-sm">
              <SyntaxHighlighter 
                language="python" 
                style={vscDarkPlus}
                customStyle={{ margin: 0, padding: '1.5rem', fontSize: '13px', lineHeight: '1.6' }}
              >
                {PYTHON_CODE}
              </SyntaxHighlighter>
            </div>
          </section>

          <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Info className="w-5 h-5 text-gray-400" />
              Key Features
            </h2>
            <ul className="space-y-3 text-sm text-gray-600">
              <li className="flex gap-3">
                <span className="font-bold text-black">01.</span>
                <span><strong>Duplicate Protection:</strong> Automatically renames files if a name collision occurs (e.g., <code>file (1).jpg</code>).</span>
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-black">02.</span>
                <span><strong>Error Handling:</strong> Catches permission errors and invalid paths gracefully.</span>
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-black">03.</span>
                <span><strong>Detailed Summary:</strong> Prints a full report of how many files were moved to each category.</span>
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-black">04.</span>
                <span><strong>Clean CLI:</strong> Simple user input interface for ease of use.</span>
              </li>
            </ul>
          </section>
        </div>

        {/* Right Column: Simulation */}
        <div className="space-y-8">
          <section className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 h-full flex flex-col">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-xl font-bold">Live Simulation</h2>
                <p className="text-sm text-gray-400">See the script in action</p>
              </div>
              <div className="flex gap-2">
                {!organized ? (
                  <button 
                    onClick={runSimulation}
                    disabled={simulating}
                    className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-full text-sm font-medium hover:bg-gray-800 transition-all disabled:opacity-50"
                  >
                    {simulating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4 fill-current" />}
                    {simulating ? 'Running...' : 'Run Script'}
                  </button>
                ) : (
                  <button 
                    onClick={resetSimulation}
                    className="flex items-center gap-2 px-4 py-2 border border-gray-200 text-gray-600 rounded-full text-sm font-medium hover:bg-gray-50 transition-all"
                  >
                    <RefreshCw className="w-4 h-4" />
                    Reset
                  </button>
                )}
              </div>
            </div>

            <div className="flex-1 bg-gray-50 rounded-xl p-6 border border-dashed border-gray-200 relative overflow-hidden">
              <AnimatePresence mode="wait">
                {!organized ? (
                  <motion.div 
                    key="unorganized"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="grid grid-cols-2 md:grid-cols-3 gap-4"
                  >
                    {files.map((file, i) => (
                      <motion.div 
                        key={`${file.name}-${i}`}
                        layoutId={`${file.name}-${i}`}
                        className="bg-white p-3 rounded-lg shadow-sm border border-gray-100 flex items-center gap-3"
                      >
                        {getIcon(file.type)}
                        <span className="text-xs font-medium truncate">{file.name}</span>
                      </motion.div>
                    ))}
                  </motion.div>
                ) : (
                  <motion.div 
                    key="organized"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-6"
                  >
                    <div className="grid grid-cols-2 gap-4">
                      {['Images', 'Documents', 'Videos', 'Audio', 'Archives', 'Code', 'Fonts', 'Others'].map((folder) => (
                        <div key={folder} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                          <div className="flex items-center gap-2 mb-3">
                            <Folder className="w-4 h-4 text-gray-400" />
                            <span className="text-xs font-bold uppercase tracking-wider">{folder}</span>
                          </div>
                          <div className="space-y-2">
                            {files.filter(f => {
                              if (folder === 'Images') return f.type === 'image';
                              if (folder === 'Documents') return f.type === 'document';
                              if (folder === 'Videos') return f.type === 'video';
                              if (folder === 'Audio') return f.type === 'audio';
                              if (folder === 'Archives') return f.type === 'archive';
                              if (folder === 'Code') return f.type === 'code';
                              if (folder === 'Fonts') return f.type === 'font';
                              if (folder === 'Others') return f.type === 'other';
                              return false;
                            }).map((f, idx) => (
                              <div key={`${f.name}-${idx}`} className="flex items-center gap-2 text-[10px] text-gray-500">
                                <ChevronRight className="w-3 h-3" />
                                {f.isDuplicate ? `${f.name.split('.')[0]} (1).${f.name.split('.')[1]}` : f.name}
                              </div>
                            ))}
                            {files.filter(f => {
                               if (folder === 'Images') return f.type === 'image';
                               if (folder === 'Documents') return f.type === 'document';
                               if (folder === 'Videos') return f.type === 'video';
                               if (folder === 'Audio') return f.type === 'audio';
                               if (folder === 'Archives') return f.type === 'archive';
                               if (folder === 'Others') return f.type === 'other';
                               return false;
                            }).length === 0 && <span className="text-[9px] text-gray-300 italic">Empty</span>}
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    <motion.div 
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      className="bg-white border border-gray-100 p-6 rounded-xl shadow-sm"
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <div className="p-1.5 bg-green-500 rounded-full">
                          <Check className="w-3 h-3 text-white" />
                        </div>
                        <span className="text-sm font-bold">Organization Summary</span>
                      </div>
                      <div className="grid grid-cols-2 gap-y-2 text-xs">
                        <span className="text-gray-400">Total Processed:</span>
                        <span className="font-mono text-right">{files.length}</span>
                        {Object.entries(getCategoryStats()).map(([cat, count]) => (
                          <React.Fragment key={cat}>
                            <span className="text-gray-400">{cat}:</span>
                            <span className="font-mono text-right">{count} files</span>
                          </React.Fragment>
                        ))}
                      </div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>

              {simulating && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute inset-0 bg-white/60 backdrop-blur-[2px] flex flex-col items-center justify-center gap-4"
                >
                  <div className="w-12 h-12 border-4 border-black border-t-transparent rounded-full animate-spin" />
                  <p className="text-sm font-bold animate-pulse">Scanning & Moving Files...</p>
                </motion.div>
              )}
            </div>
          </section>
        </div>
      </div>

      <footer className="mt-20 pt-8 border-t border-gray-100 text-center text-gray-400 text-sm">
        <p>Built with Python & React • 2026</p>
      </footer>
    </div>
  );
}
