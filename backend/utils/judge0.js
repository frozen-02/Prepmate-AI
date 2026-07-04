const axios = require('axios');

const LANGUAGE_IDS = {
  javascript: 63,
  python: 71,
  java: 62,
  cpp: 54,
};

const JUDGE0_BASE = 'https://judge0-ce.p.rapidapi.com';

const getHeaders = () => {
  const apiKey = process.env.JUDGE0_API_KEY;
  if (!apiKey || apiKey === 'your_judge0_key') {
    return null;
  }
  return {
    'Content-Type': 'application/json',
    'X-RapidAPI-Key': apiKey,
    'X-RapidAPI-Host': 'judge0-ce.p.rapidapi.com',
  };
};

const encodeBase64 = (str) => Buffer.from(str).toString('base64');

const decodeBase64 = (str) => {
  if (!str) return '';
  try {
    return Buffer.from(str, 'base64').toString('utf-8');
  } catch {
    return str;
  }
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const executeCode = async (code, language, input = '') => {
  const headers = getHeaders();
  const languageId = LANGUAGE_IDS[language];

  if (!languageId) {
    throw new Error(`Unsupported language: ${language}`);
  }

  if (!headers) {
    return mockExecution(code, language, input);
  }

  try {
    const submitResponse = await axios.post(
      `${JUDGE0_BASE}/submissions?base64_encoded=true&wait=false`,
      {
        source_code: encodeBase64(code),
        language_id: languageId,
        stdin: encodeBase64(input),
      },
      { headers, timeout: 15000 }
    );

    const token = submitResponse.data.token;
    let result = null;
    let attempts = 0;
    const maxAttempts = 20;

    while (attempts < maxAttempts) {
      await sleep(1000);
      const statusResponse = await axios.get(
        `${JUDGE0_BASE}/submissions/${token}?base64_encoded=true`,
        { headers, timeout: 10000 }
      );
      result = statusResponse.data;

      if (result.status.id > 2) break;
      attempts++;
    }

    const statusMap = {
      3: 'Accepted',
      4: 'Wrong Answer',
      5: 'Time Limit Exceeded',
      6: 'Compilation Error',
      7: 'Runtime Error',
      11: 'Runtime Error (NZEC)',
      12: 'Runtime Error (Other)',
      13: 'Internal Error',
    };

    return {
      status: statusMap[result.status.id] || result.status.description,
      stdout: decodeBase64(result.stdout),
      stderr: decodeBase64(result.stderr || result.compile_output),
      time: result.time ? `${result.time}s` : 'N/A',
      memory: result.memory ? `${result.memory} KB` : 'N/A',
    };
  } catch (error) {
    return mockExecution(code, language, input);
  }
};

const mockExecution = (code, language, input) => {
  if (language === 'javascript') {
    try {
      const logs = [];
      const mockConsole = { log: (...args) => logs.push(args.join(' ')) };
      const fn = new Function('console', 'input', code);
      fn(mockConsole, input);
      return {
        status: 'Accepted (Mock)',
        stdout: logs.join('\n') || 'No output',
        stderr: '',
        time: '0.001s',
        memory: '1024 KB',
      };
    } catch (err) {
      return {
        status: 'Runtime Error',
        stdout: '',
        stderr: err.message,
        time: 'N/A',
        memory: 'N/A',
      };
    }
  }

  if (language === 'python') {
    return {
      status: 'Accepted (Mock)',
      stdout: `[Mock execution] Python code submitted with input: ${input || 'none'}`,
      stderr: '',
      time: '0.002s',
      memory: '2048 KB',
    };
  }

  return {
    status: 'Accepted (Mock)',
    stdout: `[Mock execution] ${language} code submitted. Configure JUDGE0_API_KEY for real execution.`,
    stderr: '',
    time: '0.001s',
    memory: '1024 KB',
  };
};

module.exports = { executeCode, LANGUAGE_IDS };
