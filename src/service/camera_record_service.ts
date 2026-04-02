import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from "@nestjs/common";
import { ChildProcess } from "node:child_process";
import { spawn, ChildProcessWithoutNullStreams } from 'node:child_process';
import * as fs from 'node:fs';
import * as path from 'node:path';
import { segmentTime, timeEndRecord, video_dir } from "src/configParameter/dataConfigFile";

@Injectable()
export class camera_record_service implements OnModuleInit, OnModuleDestroy {

    private ffmpeg: ChildProcess | null = null
    private logger = new Logger(camera_record_service.name)
    outputPattern: string | undefined;
    currentListFile: string | null = null;

    onModuleInit() {
        // this.start_recording()
    }
    onModuleDestroy() {
        // this.stop_recording()
    }



    start_recording() {
        if (this.ffmpeg) {
            this.logger.warn("ffmpeg already running")
            return
        }
        const rtspUrl=process.env.rtspUrl

        if(!rtspUrl)
        throw new Error("rtsp url dont exist")

        fs.mkdirSync(video_dir,{recursive:true})

        // 1. Generate an exact timestamp at the moment recording starts
        const now = new Date();
        const timestamp = `${now.getFullYear()}-${(now.getMonth() + 1).toString().padStart(2, '0')}-${now.getDate().toString().padStart(2, '0')}_${now.getHours().toString().padStart(2, '0')}-${now.getMinutes().toString().padStart(2, '0')}-${now.getSeconds().toString().padStart(2, '0')}`;
        
        // 2. Use %03d for fragments instead of strftime. Example: cam_2024-04-02_13-36-47_000.mp4
        this.outputPattern=path.join(video_dir,`cam_${timestamp}_%03d.mp4`)
        
        // 3. Keep track of a CSV list. FFmpeg will write the exact filenames here as it records.
        this.currentListFile=path.join(video_dir,`cam_${timestamp}_list.csv`)

        const arg=[
          '-rtsp_transport', 'tcp',
          '-stimeout', '5000000',
          '-i', rtspUrl,
          '-map', '0:v:0',
          '-c', 'copy',
          '-an',
          '-f', 'segment',
          '-segment_time', segmentTime,
          '-segment_list', this.currentListFile,
          '-segment_list_type', 'csv',
          '-reset_timestamps', '1',
            this.outputPattern,
          ];

          this.ffmpeg = spawn('ffmpeg', arg, {
            stdio: ['ignore', 'pipe', 'pipe'],
          });
          this.ffmpeg.stdout?.on('data',(data:Buffer)=>{
            this.logger.debug(data.toString())
          })
          this.ffmpeg.stderr?.on('data',(data:Buffer)=>{
            this.logger.debug(data.toString())
          })
          this.ffmpeg.on('close', (code) => {
            this.logger.warn(`FFmpeg exited with code ${code}`);
            this.ffmpeg = null;
          });
      
          this.ffmpeg.on('error', (err) => {
            this.logger.error('Failed to start FFmpeg', err);
            this.ffmpeg = null;
          });
    }
    stop_recording() {
      if(!this.ffmpeg) return

      // Terminate ffmpeg properly gracefully
      this.ffmpeg.kill('SIGINT');
      this.ffmpeg=null;
      
      const listFileToUpload = this.currentListFile;
      this.currentListFile = null;
      return listFileToUpload; // Return the CSV file location to whoever needs to upload
    }

    isRunning(){
      return !!this.ffmpeg
    }

}