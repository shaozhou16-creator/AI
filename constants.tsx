
import React from 'react';
import { Subject, SubjectConfig } from './types';
import { Calculator, BookOpen, Cpu, Sparkles, Network, Database, Layers, Languages } from 'lucide-react';

export const SUBJECTS: SubjectConfig[] = [
  {
    id: Subject.MATH,
    title: '考研/竞赛数学',
    description: '深入浅出的公式推导与题型练习',
    icon: 'Calculator',
    color: 'blue',
    gradient: 'from-blue-500 to-indigo-600'
  },
  {
    id: Subject.ENGLISH_FULL,
    title: '考研英语全真',
    description: '阅读、完型、写作全方位解析',
    icon: 'BookOpen',
    color: 'emerald',
    gradient: 'from-emerald-500 to-teal-600'
  },
  {
    id: Subject.ENGLISH_VOCAB,
    title: '核心词汇速记',
    description: '单PDF上传，AI提取核心单词与例句',
    icon: 'Languages',
    color: 'pink',
    gradient: 'from-pink-500 to-rose-600',
    isVocabOnly: true
  },
  {
    id: Subject.CS408_DS,
    title: '408 数据结构',
    description: '算法复杂度、链表、树与图专题',
    icon: 'Database',
    color: 'violet',
    gradient: 'from-violet-500 to-purple-600'
  },
  {
    id: Subject.CS408_CO,
    title: '408 组成原理',
    description: '指令系统、存储器与中央处理器',
    icon: 'Cpu',
    color: 'orange',
    gradient: 'from-orange-500 to-amber-600'
  },
  {
    id: Subject.CS408_OS,
    title: '408 操作系统',
    description: '进程管理、内存分配与文件系统',
    icon: 'Layers',
    color: 'indigo',
    gradient: 'from-indigo-500 to-blue-600'
  },
  {
    id: Subject.CS408_CN,
    title: '408 计算机网络',
    description: 'TCP/IP协议栈与网络安全',
    icon: 'Network',
    color: 'cyan',
    gradient: 'from-cyan-500 to-blue-600'
  },
  {
    id: Subject.GENERAL,
    title: '任意科目',
    description: '自定义 PDF 导入任何你想学的知识',
    icon: 'Sparkles',
    color: 'slate',
    gradient: 'from-slate-500 to-slate-700'
  }
];

export const getIcon = (name: string, className?: string) => {
    switch (name) {
        case 'Calculator': return <Calculator className={className} />;
        case 'BookOpen': return <BookOpen className={className} />;
        case 'Cpu': return <Cpu className={className} />;
        case 'Sparkles': return <Sparkles className={className} />;
        case 'Network': return <Network className={className} />;
        case 'Database': return <Database className={className} />;
        case 'Layers': return <Layers className={className} />;
        case 'Languages': return <Languages className={className} />;
        default: return <BookOpen className={className} />;
    }
}
